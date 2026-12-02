package com.ranjitha.employeemanagement.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaController {

    @GetMapping({
        "/login",
        "/dashboard",
        "/employees",
        "/departments",
        "/profile"
    })
    public String forwardToFrontend() {
        return "forward:/index.html";
    }
}
