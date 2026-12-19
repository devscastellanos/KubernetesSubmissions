# Todo backend

API de todos (en memoria por ahora).

- `GET /todos` → lista de todos
- `POST /todos` → crea un todo `{ "text": "..." }` (máx. 140 caracteres)

## Ejecutar en Kubernetes

```bash
kubectl apply -f manifests/
kubectl apply -f ../todo_app/manifests/   # Ingress: / → todo-app, /todos → todo-backend
```
