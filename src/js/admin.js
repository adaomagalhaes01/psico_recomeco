// Admin logic
document.addEventListener('DOMContentLoaded', () => {
    loadData();
});

window.logout = function() {
    localStorage.removeItem('psico_admin_auth');
    window.location.href = '/login.html';
}

function loadData() {
    const consultas = JSON.parse(localStorage.getItem('psico_consultas') || '[]');
    const mensagens = JSON.parse(localStorage.getItem('psico_mensagens') || '[]');

    // Update Stats
    document.getElementById('stat-consultas').textContent = consultas.length;
    document.getElementById('stat-mensagens').textContent = mensagens.length;

    // Render Consultas
    const tbodyConsultas = document.getElementById('table-consultas');
    tbodyConsultas.innerHTML = '';
    
    if (consultas.length === 0) {
        tbodyConsultas.innerHTML = '<tr><td colspan="4" class="p-4 text-center text-slate-400">Nenhum pedido de consulta</td></tr>';
    } else {
        consultas.reverse().forEach((c) => {
            tbodyConsultas.innerHTML += \`
                <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-4 font-medium text-slate-700">\${c.nome}</td>
                    <td class="p-4 text-slate-500">\${c.servico}</td>
                    <td class="p-4 text-slate-500">\${c.data}</td>
                    <td class="p-4 text-right">
                        <button onclick="removerConsulta(\${c.id})" class="text-red-400 hover:text-red-600 p-2"><i class="ph ph-trash"></i></button>
                    </td>
                </tr>
            \`;
        });
    }

    // Render Mensagens
    const tbodyMensagens = document.getElementById('table-mensagens');
    tbodyMensagens.innerHTML = '';
    
    if (mensagens.length === 0) {
        tbodyMensagens.innerHTML = '<tr><td colspan="3" class="p-4 text-center text-slate-400">Nenhuma mensagem</td></tr>';
    } else {
        mensagens.reverse().forEach((m) => {
            tbodyMensagens.innerHTML += \`
                <tr class="hover:bg-slate-50 transition-colors">
                    <td class="p-4 font-medium text-slate-700">\${m.nome}</td>
                    <td class="p-4 text-slate-500">\${m.email}</td>
                    <td class="p-4 text-right">
                        <button onclick="verMensagem('\${m.mensagem}')" class="text-brand-primary hover:text-brand-secondary p-2"><i class="ph ph-eye"></i></button>
                        <button onclick="removerMensagem(\${m.id})" class="text-red-400 hover:text-red-600 p-2"><i class="ph ph-trash"></i></button>
                    </td>
                </tr>
            \`;
        });
    }
}

window.removerConsulta = function(id) {
    if (confirm('Tem a certeza que deseja remover este pedido?')) {
        let consultas = JSON.parse(localStorage.getItem('psico_consultas') || '[]');
        consultas = consultas.filter(c => c.id !== id);
        localStorage.setItem('psico_consultas', JSON.stringify(consultas));
        loadData();
    }
}

window.removerMensagem = function(id) {
    if (confirm('Tem a certeza que deseja remover esta mensagem?')) {
        let mensagens = JSON.parse(localStorage.getItem('psico_mensagens') || '[]');
        mensagens = mensagens.filter(m => m.id !== id);
        localStorage.setItem('psico_mensagens', JSON.stringify(mensagens));
        loadData();
    }
}

window.verMensagem = function(msg) {
    alert('Mensagem:\n\n' + msg);
}
