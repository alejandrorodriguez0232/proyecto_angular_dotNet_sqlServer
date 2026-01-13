# CRUD FullStack - .NET Core + Angular + SQL Server

Aplicación CRUD completa con .NET Core 8, Angular 17 y SQL Server.

## Requisitos

- .NET 8.0 SDK
- Node.js 18+
- SQL Server (o SQL Server Express / LocalDB)
- Angular CLI

## Configuración

### Base de Datos

1. Asegúrate de tener SQL Server en ejecución
2. Ejecuta el script `Database/Scripts/SetupDatabase.sql` para crear la base de datos y las tablas

### Backend (.NET Core API)

1. Navega a la carpeta `Backend/CRUD.API`
2. Actualiza la cadena de conexión en `appsettings.json` si es necesario
3. Ejecuta los siguientes comandos:

```bash
dotnet restore
dotnet build
dotnet run




# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.0.

## Development server

To start a local development server, run:

npm install

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
