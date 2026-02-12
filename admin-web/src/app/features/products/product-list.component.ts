import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6">
      <div class="flex justify-between mb-4">
        <h1 class="text-2xl font-bold">Produtos</h1>
        <button class="bg-blue-500 text-white px-4 py-2 rounded">Novo Produto</button>
      </div>
      <table class="w-full bg-white shadow rounded">
        <thead>
          <tr class="bg-gray-100 text-left">
            <th class="p-3">Nome</th>
            <th class="p-3">Preço</th>
            <th class="p-3">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-t">
            <td class="p-3">Hambúrguer</td>
            <td class="p-3">R$ 25,00</td>
            <td class="p-3">
              <button class="text-blue-500 mr-2">Editar</button>
              <button class="text-red-500">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class ProductListComponent {}
