\# Dokumentasi Deployment API Fiber



\## 1. Persiapan Server



Deployment dilakukan pada server Linux dengan kebutuhan:

\- Go

\- MySQL

\- Nginx

\- systemd



\## 2. Build Aplikasi



Clone repository dan masuk ke folder project.



```bash

git clone URL\_REPOSITORY

cd latihan-fiber-api

go build -o api ./cmd/api

