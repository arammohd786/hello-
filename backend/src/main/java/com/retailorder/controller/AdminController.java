package com.retailorder.controller;

import com.retailorder.dto.ProductRequest;
import com.retailorder.entity.Order;
import com.retailorder.entity.Product;
import com.retailorder.service.OrderService;
import com.retailorder.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@Tag(name = "Admin", description = "Admin-only management APIs")
public class AdminController {

    private final ProductService productService;
    private final OrderService orderService;

    /* ---- Product Management ---- */

    @PostMapping("/products")
    @Operation(summary = "Add a new product")
    public ResponseEntity<Product> createProduct(@RequestBody ProductRequest request) {
        return ResponseEntity.ok(productService.create(request));
    }

    @PutMapping("/products/{id}")
    @Operation(summary = "Update an existing product")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id,
            @RequestBody ProductRequest request) {
        return ResponseEntity.ok(productService.update(id, request));
    }

    @DeleteMapping("/products/{id}")
    @Operation(summary = "Delete a product")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/products/low-stock")
    @Operation(summary = "Get products with low stock (threshold default 5)")
    public ResponseEntity<List<Product>> lowStock(
            @RequestParam(defaultValue = "5") int threshold) {
        return ResponseEntity.ok(productService.getLowStockProducts(threshold));
    }

    /* ---- Order Management ---- */

    @GetMapping("/orders")
    @Operation(summary = "Get all orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PutMapping("/orders/{id}/status")
    @Operation(summary = "Update order status (PENDING, CONFIRMED, DELIVERED, CANCELLED)")
    public ResponseEntity<Order> updateStatus(@PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, status));
    }
}
