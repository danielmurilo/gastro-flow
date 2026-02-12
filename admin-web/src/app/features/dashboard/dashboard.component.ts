import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">Dashboard</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="p-4 bg-white rounded shadow">
          <h2 class="text-lg">Vendas Hoje</h2>
          <p class="text-3xl font-bold">R$ 1.200,00</p>
        </div>
        <div class="p-4 bg-white rounded shadow">
          <h2 class="text-lg">Pedidos Abertos</h2>
          <p class="text-3xl font-bold">5</p>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent {}
