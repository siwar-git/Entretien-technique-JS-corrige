## API Server
Install JSON Server on the Server:
Log in to your remote server and install JSON Server globally using npm:

```
npm install -g json-server
```
Start JSON Server on the Remote Server:
Start JSON Server on the remote server by running the following command:

```
json-server --watch api/db.json --routes api/routes.json
```
