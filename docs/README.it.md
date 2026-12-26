[English](../README.md) · **Italiano** · [Русский](README.ru.md)

# Marcatore per Keenetic

[Guida all’installazione](https://marcatore.github.io/packages/it/)

Marcatore instrada il traffico IPv4 dei client LAN sui bridge `br+` in base ai valori DSCP. In KeeneticOS crea una politica chiamata `DSCP-7` per il traffico con valore 7. Puoi usare qualsiasi client che imposti il DSCP. Il pacchetto non crea VPN e non cambia la rotta predefinita.

## Regole di instradamento

Il servizio gestisce solo i valori del Pool 2 (3, 7, 11, …, 63). Non modifica DSCP 0 né IPv6. KeeneticOS gestisce le connessioni di riserva. Rimuovi la WAN di riserva dalla politica se il traffico non deve mai usarla.

Quando il servizio e il firewall sono attivi, se una politica manca o cambia nome, il traffico con il relativo valore viene bloccato. Se i dati RCI non sono leggibili, il blocco riguarda tutto il Pool 2. Il servizio verifica le regole ogni cinque secondi e alla ricostruzione di `mangle`. Il blocco non è garantito prima dell’avvio, durante gli aggiornamenti o dopo l’arresto o la rimozione del servizio.

## Requisiti

Servono RCI locale su `127.0.0.1:79` e iptables con `mangle`, `dscp`, `comment`, `conntrack`, `connmark`, `MARK` e `CONNMARK`. `opkg` installa BusyBox, curl e jq. L’architettura `all` indica l’assenza di binari nativi, non la compatibilità con ogni router.

## Installazione

Esegui i comandi nella shell di Entware. Salta la prima riga se il repository è già configurato. Non installare il pacchetto sopra una versione manuale di DSCPMark: usa le stesse catene e lo stesso file PID. Se esiste `/opt/etc/dscpmark/lan.sh`, l’installazione si interrompe senza migrazione.

```sh
echo 'src/gz marcatore https://marcatore.github.io/packages/keenetic' > /opt/etc/opkg/marcatore.conf
opkg update && opkg install marcatore-keenetic
marcatore diagnose
marcatore plan
```

Dopo l’installazione il servizio è disattivato. Controlla l’elenco delle politiche, poi avvia il servizio e abilita l’avvio automatico. Dovresti vedere `Watcher running`.

```sh
marcatore start && sed -i 's/^ENABLED=0$/ENABLED=1/' /opt/etc/marcatore.conf
marcatore status
```

## Aggiornamento

```sh
opkg update && opkg upgrade marcatore-keenetic
marcatore version
marcatore status
marcatore plan
```

## Comandi del servizio

`opkg` conserva le modifiche locali a `/opt/etc/marcatore.conf`.

Arrestare il servizio

```sh
marcatore stop
```

Riavviare il servizio

```sh
marcatore restart
```

Disinstallare il pacchetto

```sh
opkg remove marcatore-keenetic
```

## [Licenze](../LICENSE.md)

- Codice del pacchetto: [MPL 2.0](../LICENSES/MPL-2.0.txt)
- Documentazione © Marcatore: [CC BY 4.0](../LICENSES/CC-BY-4.0.txt)
