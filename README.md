# Nudo — Web

Sitio web institucional y captura de leads para **Nudo**, ecosistema de orientación vocacional y profesional.

> *Un lazo suelto es solo una posibilidad. Un nudo es una decisión.*

## Stack

HTML + CSS + JS vanilla — sin frameworks. Optimizado para velocidad y SEO.
Despliegue: GitHub Pages.

## Estructura

```
web/
├── index.html          Landing principal con todas las secciones
├── gracias.html        Página post-submit del formulario
├── assets/
│   ├── css/styles.css  Sistema de diseño
│   ├── js/main.js      Interacciones
│   └── img/            Iconos / assets
└── README.md
```

## Formulario

Conectado a [FormSubmit](https://formsubmit.co/) — los leads llegan a `alohanudo@gmail.com`.
Para activar:
1. Enviar el primer formulario (FormSubmit pide confirmación al email).
2. Hacer clic en el link de confirmación que llega a alohanudo@gmail.com.
3. Listo — los siguientes leads llegan directos al inbox.

> **Próximo paso**: migrar a Supabase + HubSpot via API para CRM real.

## Roadmap web

- [ ] Conectar Calendly inline en sección agendar
- [ ] Embed video institucional (Loom o YouTube)
- [ ] Subir página de cada SKU (Pilot · Anual · Pathway)
- [ ] Subir blog/recursos para SEO
- [ ] Conectar Plausible Analytics
- [ ] Dominio propio: `nudo.education` o `hechonudo.com`

## Desarrollo local

Cualquier servidor HTTP simple sirve:

```bash
cd web
python3 -m http.server 8000
# Abrir http://localhost:8000
```

## Equipo

- Santiago Torres · Fundador
- Marta Franco · Co-fundadora
- Antonio Torres · Co-fundador
- Nicolás Gnecco · Producto / tecnología
