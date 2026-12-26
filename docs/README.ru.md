[English](../README.md) · [Italiano](README.it.md) · **Русский**

# Marcatore для Keenetic

[Инструкция по установке](https://marcatore.github.io/packages/ru/)

Marcatore направляет IPv4-трафик клиентов локальной сети на мостах `br+` по меткам DSCP. Например, для метки 7 создайте в KeeneticOS политику с именем `DSCP-7`. Подойдёт любой клиент, который выставляет DSCP. Пакет не создаёт VPN и не меняет маршрут по умолчанию.

## Правила маршрутизации

Служба обрабатывает только метки Pool 2 (3, 7, 11, …, 63). DSCP 0 и IPv6 остаются без изменений. Резервные маршруты определяет KeeneticOS. Уберите резервный WAN из политики, если трафик не должен выходить через него.

При работающих службе и межсетевом экране трафик с меткой без соответствующей политики блокируется, в том числе после её переименования. Если данные RCI прочитать не удалось, блокируется весь Pool 2. Служба проверяет правила каждые пять секунд и при пересборке `mangle`. До запуска, во время обновления, после остановки или удаления службы блокировка не гарантируется.

## Требования

Нужны локальный RCI на `127.0.0.1:79` и iptables с `mangle`, `dscp`, `comment`, `conntrack`, `connmark`, `MARK` и `CONNMARK`. BusyBox, curl и jq установит `opkg`. Архитектура `all` означает отсутствие нативных бинарников, а не совместимость со всеми роутерами.

## Установка

Выполните команды в оболочке Entware. Если репозиторий уже подключён, пропустите первую строку. Не устанавливайте пакет поверх ручной версии DSCPMark: она использует те же цепочки и PID-файл. При наличии `/opt/etc/dscpmark/lan.sh` установка прервётся. Автоматической миграции нет.

```sh
echo 'src/gz marcatore https://marcatore.github.io/packages/keenetic' > /opt/etc/opkg/marcatore.conf
opkg update && opkg install marcatore-keenetic
marcatore diagnose
marcatore plan
```

После установки служба выключена. Сверьте список политик, затем запустите службу и включите автозапуск. Ожидаемый результат — `Watcher running`.

```sh
marcatore start && sed -i 's/^ENABLED=0$/ENABLED=1/' /opt/etc/marcatore.conf
marcatore status
```

## Обновление

```sh
opkg update && opkg upgrade marcatore-keenetic
marcatore version
marcatore status
marcatore plan
```

## Управление службой

`opkg` сохраняет локальные изменения в `/opt/etc/marcatore.conf`.

Остановить службу

```sh
marcatore stop
```

Перезапустить службу

```sh
marcatore restart
```

Удалить пакет

```sh
opkg remove marcatore-keenetic
```

## [Лицензии](../LICENSE.md)

- Код пакета: [MPL 2.0](../LICENSES/MPL-2.0.txt)
- Документация © Marcatore: [CC BY 4.0](../LICENSES/CC-BY-4.0.txt)
