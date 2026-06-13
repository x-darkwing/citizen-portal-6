# k3s Deployment Guide — citizen-portal-6

## Prerequisites
```bash
mkdir -p ~/.kube
sudo cp /etc/rancher/k3s/k3s.yaml ~/.kube/config
sudo chown $USER:$USER ~/.kube/config
export KUBECONFIG=~/.kube/config
```

## Step 1 — Install cert-manager (for TLS)
```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.14.0/cert-manager.yaml
kubectl wait --namespace cert-manager --for=condition=ready pod --selector=app.kubernetes.io/instance=cert-manager --timeout=120s
```

## Step 2 — Deploy in order
```bash
kubectl apply -f 00-namespace.yaml
kubectl apply -f 01-database.yaml
kubectl apply -f 02-cache.yaml
kubectl apply -f 03-backend.yaml
kubectl apply -f 04-frontend.yaml
kubectl apply -f 05-hpa.yaml
kubectl apply -f ingress/01-traefik-middleware.yaml
kubectl apply -f ingress/02-cluster-issuer.yaml
kubectl apply -f ingress/03-certificate.yaml
kubectl apply -f ingress/04-ingress.yaml
```

## Step 3 — Verify
```bash
kubectl get all -n production
kubectl get ingress -n production
```

## Access without a domain (local testing)
Frontend is available directly via NodePort:
http://<your-vm-ip>:30080

Get your VM IP:
hostname -I
