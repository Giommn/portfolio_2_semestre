# Portfolio2semestre

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.5.

## Development server

To start a local development server, run:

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


________________________________________________________________________________________________________________________________________________________________________________________

Para rodar o Backend basta rodar:

```bash
node server.js
```
E rodar o angular em outra instância de terminal com:

```bash
ng serve
```

o site ao clicar em alguma rota na primeira vez que é carregado pode carregar a rota desejada na mesma página incial, para resolver isso basta recarregar a página que funcionará normalmente.

Se ao clicar em uma rota como a de disciplinas ou projetos, não carregar seus respectivos dados, clique em dois inputs que estão presentes ali e tudo  carregará normalmente. Para qualquer ação como a de excluir, salvar, adicionar, etc. É recomendável dar um clique duplo no botão.

na rota de dashboard, se aparecer tudo zerado, recarregue a página e todos as estatísticas aparecerão.