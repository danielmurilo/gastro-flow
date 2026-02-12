import 'package:flutter/material.dart';
import '../cart/cart_screen.dart';

class MenuScreen extends StatelessWidget {
  const MenuScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Cardápio'),
        actions: [
          IconButton(
            icon: const Icon(Icons.shopping_cart),
            onPressed: () {
              Navigator.of(context).push(
                MaterialPageRoute(builder: (_) => const CartScreen()),
              );
            },
          )
        ],
      ),
      body: ListView.builder(
        itemCount: 10,
        itemBuilder: (context, index) {
          return ListTile(
            title: Text('Produto ${index + 1}'),
            subtitle: Text('R\$ ${(index + 1) * 10},00'),
            trailing: IconButton(
              icon: const Icon(Icons.add),
              onPressed: () {
                // Add to cart
              },
            ),
          );
        },
      ),
    );
  }
}
