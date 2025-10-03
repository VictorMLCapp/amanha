# 🏥 DASA Supply Visibility System

Sistema web completo para gestão de visibilidade de suprimentos hospitalares da DASA.

## 🚀 Como executar

### Opção 1: Execução rápida
```bash
npx http-server . -p 3000 -c-1
```

### Opção 2: Servidor local
```bash
npm install
npm start
```

## 📋 Características

- **Dashboard Simplificado**: Consumo diário de 2 itens (Luva Cirúrgica e Seringas 10ml) nos últimos 30 dias
- **Sistema de Alertas**: Mensagens automáticas quando estoque está baixo ("baixo nível de produtos no estoque, por favor reabastecer X quantidade de itens")
- **Gestão de Dados**: CRUD completo para hospitais, materiais, exames médicos, configurações laboratoriais e equipes biomédicas
- **Interface Responsiva**: Design DASA com cores corporativas azuis
- **Dados Persistidos**: Usando LocalStorage para manter dados entre sessões

## 🎯 Funcionalidades Principais

### Dashboard
- Consumo diário dos últimos 30 dias
- Alertas de estoque baixo por unidade
- Sugestões de reposição inteligentes
- Status visual dos estoques

### Gestão de Dados
- Hospitais e Unidades DASA
- Materiais Médicos
- Exames Médicos 
- Configurações Laboratoriais
- Equipes Biomédicas
- Registros Operacionais

## 🛠 Tecnologias

- HTML5 / CSS3 / JavaScript
- Bootstrap 5
- Chart.js
- Font Awesome
- LocalStorage para persistência

## 📱 Acesso

Após iniciar o servidor, acesse:
- **http://localhost:3000** - Página Principal
- **http://localhost:3000/dashboard.html** - Dashboard Direto
- **http://localhost:3000/gestao.html** - Gestão de Dados

## 🏢 Sobre DASA

Sistema desenvolvido para as unidades DASA, integrando dados reais de consumo hospitalar e configurações laboratoriais.
