// archivo principal del frontend
// aca van validaciones, eventos, fetch y drag and drop

document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupTicketForm();
    setupDragAndDrop();
    setupTicketSearch();
    setupTicketReload();
    setupDashboardRefresh();
    paintDashboardBars();
});

function setupMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    if (!toggle || !menu) {
        return;
    }

    toggle.addEventListener('click', () => {
        menu.classList.toggle('is-open');
    });
}

function setupTicketForm() {
    const form = document.getElementById('ticketForm');

    if (!form) {
        return;
    }

    const nameInput = document.getElementById('nombre_solicitante');
    const emailInput = document.getElementById('correo_solicitante');
    const titleInput = document.getElementById('titulo');
    const priorityInput = document.getElementById('prioridad');
    const descriptionInput = document.getElementById('descripcion');
    const fileInput = document.getElementById('archivo-evidencia');
    const alertBox = document.getElementById('formAlert');
    const counter = document.getElementById('descriptionCounter');

    if (descriptionInput && counter) {
        const updateCounter = () => {
            counter.textContent = `${descriptionInput.value.length} / 1000`;
        };

        descriptionInput.addEventListener('input', updateCounter);
        updateCounter();
    }

    form.addEventListener('submit', (event) => {
        clearErrors(form);

        if (alertBox) {
            alertBox.textContent = '';
        }

        let hasError = false;

        if (!nameInput.value.trim()) {
            showFieldError(nameInput, 'escribe tu nombre');
            hasError = true;
        } else if (nameInput.value.trim().length < 3) {
            showFieldError(nameInput, 'el nombre debe tener al menos 3 caracteres');
            hasError = true;
        }

        if (!emailInput.value.trim()) {
            showFieldError(emailInput, 'escribe un correo');
            hasError = true;
        } else if (!isValidEmail(emailInput.value.trim())) {
            showFieldError(emailInput, 'escribe un correo válido');
            hasError = true;
        }

        if (!titleInput.value.trim()) {
            showFieldError(titleInput, 'escribe un asunto');
            hasError = true;
        } else if (titleInput.value.trim().length < 5) {
            showFieldError(titleInput, 'el asunto es demasiado corto');
            hasError = true;
        }

        if (!priorityInput.value.trim()) {
            showFieldError(priorityInput, 'selecciona una prioridad');
            hasError = true;
        }

        if (!descriptionInput.value.trim()) {
            showFieldError(descriptionInput, 'describe el problema');
            hasError = true;
        } else if (descriptionInput.value.trim().length < 10) {
            showFieldError(descriptionInput, 'la descripción debe tener al menos 10 caracteres');
            hasError = true;
        }

        if (!fileInput.files || fileInput.files.length === 0) {
            showFieldError(fileInput, 'debes adjuntar un archivo de evidencia');
            hasError = true;
        }

        if (hasError) {
            event.preventDefault();

            if (alertBox) {
                alertBox.textContent = 'corrige los campos marcados antes de enviar';
            }
        }
    });
}

function setupDragAndDrop() {
    const zonaArrastre = document.getElementById('zona-arrastre');
    const inputArchivo = document.getElementById('archivo-evidencia');
    const archivoSeleccionado = document.getElementById('archivo-seleccionado');

    if (!zonaArrastre || !inputArchivo || !archivoSeleccionado) {
        return;
    }

    let archivoActual = null;

    const mostrarArchivo = (archivo) => {
        archivoSeleccionado.textContent = archivo.name;
        archivoSeleccionado.style.color = '#adb58d';
    };

    zonaArrastre.addEventListener('click', () => {
        inputArchivo.click();
    });

    zonaArrastre.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputArchivo.click();
        }
    });

    inputArchivo.addEventListener('change', () => {
        if (inputArchivo.files.length === 0) {
            archivoActual = null;
            archivoSeleccionado.textContent = 'Ningún archivo seleccionado';
            archivoSeleccionado.style.color = '';
            return;
        }

        archivoActual = inputArchivo.files[0];
        mostrarArchivo(archivoActual);
    });

    zonaArrastre.addEventListener('dragover', (event) => {
        event.preventDefault();
        zonaArrastre.classList.add('activa');
    });

    zonaArrastre.addEventListener('dragleave', () => {
        zonaArrastre.classList.remove('activa');
    });

    zonaArrastre.addEventListener('drop', (event) => {
        event.preventDefault();
        zonaArrastre.classList.remove('activa');

        try {
            const archivos = event.dataTransfer.files;

            if (archivos.length === 0) {
                throw new Error('no se arrastró ningún archivo');
            }

            archivoActual = archivos[0];

            // asignamos el archivo al input para que el formulario si lo envie
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(archivoActual);
            inputArchivo.files = dataTransfer.files;

            mostrarArchivo(archivoActual);
        } catch (error) {
            archivoActual = null;
            archivoSeleccionado.textContent = `Error: ${error.message}`;
            archivoSeleccionado.style.color = '#ca5467';
        }
    });
}

function setupTicketSearch() {
    const searchInput = document.getElementById('ticketSearch');
    const rows = document.querySelectorAll('[data-ticket-row]');

    if (!searchInput || rows.length === 0) {
        return;
    }

    searchInput.addEventListener('input', () => {
        const term = searchInput.value.trim().toLowerCase();

        rows.forEach((row) => {
            const text = row.textContent.toLowerCase();
            const matches = text.includes(term);

            row.style.display = matches ? '' : 'none';
        });
    });
}

function setupTicketReload() {
    const reloadBtn = document.getElementById('reloadTicketsBtn');
    const tableBody = document.getElementById('ticketTableBody');
    const message = document.getElementById('ticketReloadMessage');

    if (!reloadBtn || !tableBody) {
        return;
    }

    reloadBtn.addEventListener('click', async () => {
        try {
            reloadBtn.disabled = true;
            reloadBtn.textContent = 'recargando...';

            if (message) {
                message.textContent = 'actualizando la lista sin recargar la pagina...';
            }

            const response = await fetch('/tickets', {
                headers: {
                    'X-Requested-With': 'fetch'
                }
            });

            if (!response.ok) {
                throw new Error('no se pudo obtener la lista');
            }

            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            const newBody = doc.getElementById('ticketTableBody');

            if (newBody) {
                tableBody.innerHTML = newBody.innerHTML;

                if (message) {
                    message.textContent = `lista actualizada • ${new Date().toLocaleTimeString('es-MX')}`;
                }
            }
        } catch (error) {
            if (message) {
                message.textContent = 'no se pudo recargar la lista ahorita';
            }
        } finally {
            reloadBtn.disabled = false;
            reloadBtn.textContent = 'Recargar Lista';
        }
    });
}

function setupDashboardRefresh() {
    const refreshBtn = document.getElementById('refreshDashboardBtn');
    const message = document.getElementById('dashboardMessage');

    if (!refreshBtn) {
        return;
    }

    refreshBtn.addEventListener('click', async () => {
        try {
            refreshBtn.disabled = true;
            refreshBtn.textContent = 'actualizando...';

            if (message) {
                message.textContent = 'obteniendo datos del panel sin recargar...';
            }

            const response = await fetch('/dashboard', {
                headers: {
                    'X-Requested-With': 'fetch'
                }
            });

            if (!response.ok) {
                throw new Error('falló el refresh');
            }

            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            updateDashboardStat('total_tickets', doc);
            updateDashboardStat('abiertos', doc);
            updateDashboardStat('en_proceso', doc);
            updateDashboardStat('cerrados', doc);

            paintDashboardBars();

            if (message) {
                message.textContent = `panel actualizado • ${new Date().toLocaleTimeString('es-MX')}`;
            }
        } catch (error) {
            if (message) {
                message.textContent = 'no se pudo actualizar el panel ahorita';
            }
        } finally {
            refreshBtn.disabled = false;
            refreshBtn.textContent = 'Refrescar Panel';
        }
    });
}

function updateDashboardStat(key, doc) {
    const current = document.querySelector(`[data-stat="${key}"]`);
    const incoming = doc.querySelector(`[data-stat="${key}"]`);

    if (!current || !incoming) {
        return;
    }

    current.textContent = incoming.textContent.trim();
}

function paintDashboardBars() {
    const totalElement = document.querySelector('[data-stat="total_tickets"]');
    const openElement = document.querySelector('[data-stat="abiertos"]');
    const progressElement = document.querySelector('[data-stat="en_proceso"]');
    const closedElement = document.querySelector('[data-stat="cerrados"]');

    if (!totalElement || !openElement || !progressElement || !closedElement) {
        return;
    }

    const total = Number(totalElement.textContent) || 0;
    const abiertos = Number(openElement.textContent) || 0;
    const enProceso = Number(progressElement.textContent) || 0;
    const cerrados = Number(closedElement.textContent) || 0;

    setBarWidth('abiertos', total, abiertos);
    setBarWidth('en_proceso', total, enProceso);
    setBarWidth('cerrados', total, cerrados);
}

function setBarWidth(key, total, value) {
    const bar = document.querySelector(`[data-bar="${key}"]`);

    if (!bar) {
        return;
    }

    const percent = total > 0 ? (value / total) * 100 : 0;

    bar.style.width = `${Math.min(percent, 100)}%`;
}

function showFieldError(input, message) {
    const field = input.closest('.field');
    const errorBox = field ? field.querySelector('.field-error') : null;

    if (errorBox) {
        errorBox.textContent = message;
    }

    input.setAttribute('aria-invalid', 'true');
}

function clearErrors(form) {
    const errorBoxes = form.querySelectorAll('.field-error');
    const fields = form.querySelectorAll('input, select, textarea');

    errorBoxes.forEach((box) => {
        box.textContent = '';
    });

    fields.forEach((field) => {
        field.removeAttribute('aria-invalid');
    });
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}
