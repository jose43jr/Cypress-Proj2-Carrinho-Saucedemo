Projeto 02 – Fluxo de Carrinho (SauceDemo)
Objetivo

Validar o fluxo de compra inicial em um e-commerce de demonstração (SauceDemo), garantindo que o usuário consiga:

adicionar produtos ao carrinho,

visualizar os itens selecionados,

remover itens indesejados,

e iniciar o checkout.

Este tipo de teste protege diretamente a parte mais sensível de qualquer loja online: conversão (dinheiro entrando).
Se o carrinho falha, o faturamento cai.

Ferramentas:

Cypress (teste end-to-end)

Node.js / npm

VS Code

Git / GitHub

Credenciais de teste conhecidas:

usuário: standard_user

senha: secret_sauce

Aplicação alvo:
https://www.saucedemo.com/

Estratégia de teste

Cada teste começa fazendo login com um usuário válido (standard_user) e confirmando que estamos na página de produtos (/inventory.html).
Isso acontece em um beforeEach(), que roda antes de cada caso de teste.
Por quê? Assim cada cenário é independente: falha em um teste não “sujará” o outro.

Cenários de Teste
1. Adicionar um produto ao carrinho e exibir no carrinho

Dado
Dado que o usuário fez login com sucesso e está na página de inventário

Quando
Quando ele clica em “Add to cart” para um produto específico (ex: Sauce Labs Backpack)
E depois clica no ícone do carrinho

Então
Então o contador do carrinho deve mostrar 1
E dentro da página do carrinho deve aparecer exatamente esse produto

Por que isso é importante:
Esse cenário garante que o botão “Add to cart” realmente adiciona o item e que o estado do carrinho é refletido na interface (contador e listagem).
Se isso quebra, o usuário acha que adicionou e não adicionou → abandono de compra.

2. Adicionar dois produtos, remover um e manter o outro

Dado
Dado que o usuário está logado na página de inventário

Quando
Quando ele adiciona dois itens diferentes (por exemplo “Sauce Labs Backpack” e “Sauce Labs Bike Light”)
E vai para o carrinho
E remove apenas um deles

Então
Então o carrinho deve continuar exibindo somente o item que sobrou
E o carrinho não deve mostrar o item que foi removido
E a contagem de itens deve refletir corretamente

Por que isso é importante:
Fluxo real de compra inclui arrependimento (“vou tirar esse item aqui”).
Se remover não funciona, o usuário abandona tudo. Isso afeta a taxa de conversão (venda perdida).
Esse teste também garante que o sistema não confunde nomes e preços entre itens diferentes.

3. Iniciar checkout com itens no carrinho

Dado
Dado que o usuário já tem pelo menos um item no carrinho

Quando
Quando ele abre o carrinho e clica no botão “Checkout”

Então
Então ele deve ser redirecionado para a tela de informações do comprador (ex: /checkout-step-one.html)
E essa tela deve pedir os dados do cliente (nome/CEP etc.)

Por que isso é importante:
Isso confirma que o fluxo de compra avança da etapa Carrinho → Checkout.
Se esse botão não funciona, ninguém finaliza compra. É impacto direto no faturamento.