#  Spring Boot + Keycloak + React (BFF Pattern)

> [!NOTE]
> >Este é um projeto didático focado na implementação de segurança moderna utilizando o padrão **BFF (Backend for Frontend)** com OAuth2 e OpenID Connect.
> >O objetivo é praticar como proteger uma aplicação Single Page Application (SPA) de forma segura, mantendo tokens sensíveis longe do navegador (armazenados no Gateway) e utilizando **Keycloak** como Identity Provider.

---

##  Arquitetura do Projeto

O projeto está organizado como um Monorepo contendo 3 módulos distintos:

```mermaid
graph LR
    User["Usuário/Navegador"] -- Porta 3000 --> Front["React Front-end"]
    Front -- Cookie Sessão --> Gateway["Spring Gateway (8000)"]
    Gateway -- Token Relay --> Resource["Resource Server (9000)"]
    Gateway -- Autenticação --> Keycloak["Keycloak (8080)"]
```

---
### Componentes do Projeto

* **`front` (React + Vite):** Interface do usuário. Não manipula tokens JWT diretamente, apenas usa a sessão (Cookie) do Gateway.
* **`gateway` (Spring Cloud Gateway):** Atua como OAuth2 Client. É o "guarda-costas". Ele realiza a troca do código pelo token, armazena o token em sessão segura e repassa as requisições para os microsserviços.
* **`security` (Resource Server):** A API protegida. Recebe o JWT validado pelo Gateway e retorna os dados.
* **Docker (Keycloak):** Servidor de Identidade e Acesso.

---

##  Tecnologias Utilizadas

* **Java 21** + **Spring Boot 3**
* **Spring Cloud Gateway** (TokenRelay, OAuth2Login)
* **Spring Security** (Resource Server, OIDC)
* **React.js** + **Vite**
* **Docker** (Containerização do Keycloak)
* **Axios** (Consumo de API)


---

## Execução

### Keycloak (Docker)
```bash
docker run -d -p 8080:8080 -e KEYCLOAK_ADMIN=admin -e KEYCLOAK_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:22.0.5 start-dev
```

### Terminal 1 (Backend - Resource):

```bash
cd security
./mvnw spring-boot:run
# Roda na porta 9000
###Terminal 2 (Backend - Gateway):
```

### Terminal 2 (Backend - Gateway):
```bash
cd gateway
./mvnw spring-boot:run
# Roda na porta 8000
```

### Terminal 3 (Frontend):
```bash
cd front
npm install
npm run dev
# Roda na porta 3000 (mas deve ser configurado para apontar para a 8000)
```
---
##  Como Testar
1.  Abra o navegador em `http://localhost:3000`.
2.  Clique no botão **Login com Keycloak**.
3.  Você será redirecionado para o fluxo: **Gateway (8000) -> Keycloak (8080)**.
4.  Faça login (crie um usuário no Keycloak se precisar).
5.  O Keycloak devolve o controle para o Gateway, que cria a sessão e te redireciona de volta para o React.
6.  Ao clicar em **"Recurso Protegido"**, o Frontend chama a porta **8000**, que anexa o Token automaticamente e busca os dados na porta **9000**.

---

##  Conceitos Demonstrados

* **BFF (Backend for Frontend):** O Frontend não sabe o que é um JWT. Ele confia inteiramente no Gateway através de Cookies `HttpOnly`. Isso previne ataques XSS (Cross-Site Scripting) de roubo de token.
* **Token Relay:** O Gateway pega o token da sessão e o "retransmite" no Header `Authorization` para os microsserviços internos.
* **PKCE (Proof Key for Code Exchange):** Proteção extra no fluxo de login para garantir que o código de autorização não foi interceptado.

---

## Erros Comuns
* **Loop de Redirecionamento / Erro de CORS:**
    * Verifique se o Frontend está fazendo chamadas para `localhost:8000` com a flag `withCredentials: true`.
* **Invalid Parameter: redirect_uri:**
    * A URL cadastrada no Keycloak deve ser a do Gateway (`http://localhost:8000/login/oauth2/code/keycloak`), não a do React (3000).
* **Docker Error:**
    * Se estiver no Windows e o Docker der erro de pipe, rode o comando: `docker context use default`.
