**English** · [Italiano](docs/README.it.md) · [Русский](docs/README.ru.md)

# Marcatore for Keenetic

[Installation guide](https://marcatore.github.io/packages/)

Marcatore routes IPv4 traffic from LAN clients on `br+` bridges according to DSCP tags. In KeeneticOS, create a policy named `DSCP-7` to route traffic tagged 7. Any client that sets DSCP can use it. The package does not create VPNs or change the default route.

## Routing rules

Only Pool 2 tags (3, 7, 11, …, 63) are handled. DSCP 0 and IPv6 are untouched. KeeneticOS controls fallback routes. Remove the backup WAN from the policy if traffic must never use it.

With the service and firewall running, a missing or renamed policy blocks its tag. If RCI data cannot be read, all Pool 2 tags are blocked. Rules are checked every five seconds and when `mangle` is rebuilt. Blocking is not guaranteed before startup, during upgrades or after stopping or removing the service.

## Requirements

You need local RCI at `127.0.0.1:79` and iptables with `mangle`, `dscp`, `comment`, `conntrack`, `connmark`, `MARK` and `CONNMARK`. `opkg` installs BusyBox, curl and jq. Architecture `all` means no native binaries, not support for every router.

## Install

Run these commands in the Entware shell. Skip the first line if the feed is already configured. Do not install over a manual DSCPMark setup: it shares the chains and PID file. The installer rejects `/opt/etc/dscpmark/lan.sh` and does not migrate it.

```sh
echo 'src/gz marcatore https://marcatore.github.io/packages/keenetic' > /opt/etc/opkg/marcatore.conf
opkg update && opkg install marcatore-keenetic
marcatore diagnose
marcatore plan
```

The service starts disabled. Check the policy list, then start the service and enable it at boot. Expect `Watcher running`.

```sh
marcatore start && sed -i 's/^ENABLED=0$/ENABLED=1/' /opt/etc/marcatore.conf
marcatore status
```

## Update

```sh
opkg update && opkg upgrade marcatore-keenetic
marcatore version
marcatore status
marcatore plan
```

## Service commands

`opkg` preserves local changes to `/opt/etc/marcatore.conf`.

Stop the service

```sh
marcatore stop
```

Restart the service

```sh
marcatore restart
```

Uninstall the package

```sh
opkg remove marcatore-keenetic
```

## [Licenses](LICENSE.md)

- Package code: [MPL 2.0](LICENSES/MPL-2.0.txt)
- Documentation © Marcatore: [CC BY 4.0](LICENSES/CC-BY-4.0.txt)
