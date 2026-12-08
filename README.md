# MANNÚ NN — Site oficial

Site da atleta de Brazilian Jiu-Jitsu MANNÚ NN: trajetória, conquistas, galeria, agenda e oportunidades de patrocínio.

Site estático (HTML, CSS e JavaScript puros, sem dependências ou build). Para ver localmente, abra o `index.html` no navegador.

## Estrutura

```
index.html            página única, com todas as seções
css/
  style.css           estilos do site
js/
  dados-carreira.js   fotos da linha do tempo da carreira
  dados-galeria.js    itens da galeria (categoria, foto, posição)
  main.js             comportamento do site e conteúdo editável
                      (conquistas, agenda, patrocinadores, contatos)
assets/
  cursor/             ícones do cursor personalizado
  img/
    hero/             fundo e foto principal
    sobre/            fotos da seção Sobre
    conquistas/       fotos dos cards de conquistas
    carreira/         fotos da linha do tempo
    galeria/          fotos da galeria
    historia/         foto da seção História
    agenda/           artes dos eventos
    midia-kit/        prints de métricas das redes
    patrocinio/       foto da seção "Por que apoiar"
    patrocinadores/   logos dos patrocinadores
```

## Como editar

- **Textos:** direto no `index.html`.
- **Conquistas, agenda, patrocinadores e contatos:** bloco de configuração no começo do `js/main.js`.
- **Trocar uma foto:** substitua o arquivo na pasta de `assets/img/` mantendo o mesmo nome.

## Publicar

GitHub Pages: Settings → Pages → Branch `main`, pasta `/ (root)`.
