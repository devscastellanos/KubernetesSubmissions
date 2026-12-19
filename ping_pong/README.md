# Ping-pong

Responde `pong N` en `GET /pingpong` e incrementa un contador en memoria.

## Ejecutar en Kubernetes

```bash
kubectl apply -f manifests/
kubectl apply -f ../log_output/manifests/   # Ingress compartido
# abrir http://localhost:8081/pingpong
```

## Base de datos

El contador se guarda en Postgres (StatefulSet `postgres-ss`, 1 réplica, almacenamiento `local-path`).

Antes de aplicar los manifiestos, crear el Secret con la contraseña (no se versiona):

```bash
kubectl create secret generic postgres-secret -n exercises \
  --from-literal=POSTGRES_PASSWORD='<contraseña>'
kubectl apply -f manifests/
```
