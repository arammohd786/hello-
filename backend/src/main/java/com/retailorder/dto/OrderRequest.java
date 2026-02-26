package com.retailorder.dto;

import lombok.Data;

@Data
public class OrderRequest {
    private String address;
    private String couponCode;
}
