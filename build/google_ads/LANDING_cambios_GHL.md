# Cambios en GHL para medir Google Ads (antes del 4 ene)

Funnel "Orchid · Agendar" (Sites → Funnels). Cada paso tiene un elemento Custom Code con el HTML completo (ver `build/landings/newsletter_book/HANDOFF.md`, "Cómo actualizar una página en GHL").
Reemplazar `AW-XXXXXXXXX` por el ID de conversión de la cuenta y `ETIQUETA` por la etiqueta de la conversión "Cita agendada" (Google Ads → Objetivos → Conversiones → Cita agendada → Configurar etiqueta → "Instalar la etiqueta por tu cuenta").

## 1. `/book-a-call`: etiqueta de Google

Pegar al principio del Custom Code, antes del script de la página:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-XXXXXXXXX');
</script>
```

El script de la página solo borra de la URL los datos personales (`first_name`, `email`, `phone`…), así que el `gclid` de Google se conserva y la etiqueta lo guarda en una cookie del dominio `go.orchidpros.com`. Verificar en la página publicada que esa línea (161 en el repo) siga igual.

## 2. `/book-a-call`: filtro de empleo

Debajo del título "A bilingual professional on your team.", una línea:

> For business owners hiring help. Not a job posting.

## 3. `/book-a-call-thanks`: conversión "Cita agendada"

Pegar al principio del Custom Code la misma etiqueta del punto 1 y, después del script que limpia la URL, el evento una vez por sesión (igual que el Schedule de Meta):

```html
<script>
  (function () {
    var key = 'orx_gads_cita', sent = false;
    try { sent = sessionStorage.getItem(key) === '1'; } catch (_) {}
    if (!sent) {
      gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXX/ETIQUETA' });
      try { sessionStorage.setItem(key, '1'); } catch (_) {}
    }
  })();
</script>
```

La página de gracias no trae el `gclid` en la URL (llega por la redirección del calendario), pero la etiqueta lo lee de la cookie que dejó `/book-a-call`. No hace falta tocar el script que limpia la URL.

## 4. Prueba (TEST 59)

1. Abrir `https://go.orchidpros.com/book-a-call?gclid=TEST59&utm_source=google&utm_medium=cpc&utm_campaign=gads_va_ene27` en una ventana privada.
2. Con Google Tag Assistant: debe verse la etiqueta AW- en las dos páginas y el evento de conversión en la de gracias.
3. Agendar con TEST 59 / 3057124059 / hmlizarralde+59@gmail.com. En GHL el contacto debe llegar con utm_source=google.
4. Cancelar la cita de prueba en GHL.
