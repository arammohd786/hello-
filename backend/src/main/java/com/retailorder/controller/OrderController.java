package com.retailorder.controller;

import com.retailorder.dto.OrderRequest;
import com.retailorder.entity.Order;
import com.retailorder.entity.User;
import com.retailorder.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Tag(name = "Orders", description = "Order placement and history APIs")
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/place")
    @Operation(summary = "Place order from current cart")
    public ResponseEntity<Order> placeOrder(@AuthenticationPrincipal User user,
            @RequestBody OrderRequest request) {
        return ResponseEntity.ok(orderService.placeOrder(user, request));
    }

    @GetMapping("/my")
    @Operation(summary = "Get current user's order history")
    public ResponseEntity<List<Order>> myOrders(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(orderService.getUserOrders(user));
    }

    @PostMapping("/reorder/{orderId}")
    @Operation(summary = "Reorder a previous order")
    public ResponseEntity<Order> reorder(@AuthenticationPrincipal User user,
            @PathVariable Long orderId) {
        return ResponseEntity.ok(orderService.reorder(user, orderId));
    }
}
