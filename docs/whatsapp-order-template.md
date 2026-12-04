# Notificação de pedidos pelo WhatsApp

O webhook de pagamento usa a WhatsApp Business Cloud API para enviar uma mensagem ao proprietário quando o pedido é pago. O modelo precisa ser criado e aprovado no WhatsApp Manager antes de habilitar o envio.

Configure um modelo de categoria **Utility** chamado `freitas_novo_pedido`, em português (`pt_BR`), com cabeçalho do tipo **Image** e o corpo abaixo. O cabeçalho recebe a foto do produto; o corpo tem oito parâmetros posicionais:

```text
Pedido pago: {{1}}
Produto: {{2}}
Tamanho BR: {{3}}
Quantidade: {{4}}
Comprador: {{5}}
Endereço: {{6}}
E-mail: {{7}}
Valor do item: {{8}}
```

Adicione exemplos realistas para os oito parâmetros ao submeter o modelo para aprovação. Para cada item do pedido, o site envia uma mensagem com a foto correspondente e os dados de entrega.

No ambiente de produção, configure `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_ORDER_TEMPLATE` e `NEXT_PUBLIC_SITE_URL`. O último precisa ser o domínio público HTTPS da loja para que a Meta consiga buscar as fotos. O destinatário é o número do proprietário `+55 81 9896-0289`.
