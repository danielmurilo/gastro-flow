import 'package:flutter/material.dart';

class OrderScreen extends StatelessWidget {
  final String tableId;
  const OrderScreen({super.key, required this.tableId});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Pedido - Mesa $tableId')),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              children: const [
                ListTile(title: Text('Item 1'), subtitle: Text('R\$ 20,00')),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: ElevatedButton(
              onPressed: () {
                // Send to production
              },
              child: const Text('Enviar para Produção'),
            ),
          )
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          // Add item
        },
        child: const Icon(Icons.add),
      ),
    );
  }
}
