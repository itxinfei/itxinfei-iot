package com.itxinfei.iot.controller;

import com.itxinfei.iot.vo.AdminVO;
import com.itxinfei.iot.vo.LoginResultVO;
import com.itxinfei.iot.service.AdminService;
import com.itxinfei.iot.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * 用户登录
 */
@RestController
public class AdminController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/login")
    public LoginResultVO login(@RequestBody AdminVO admin) {
        LoginResultVO result = new LoginResultVO();
        Integer adminId = adminService.login(admin.getLoginName(), admin.getPassword());
        if (adminId < 0) {
            result.setLoginSuccess(false);
            return result;
        }
        result.setAdminId(adminId);
        String token = JwtUtil.createJWT(adminId);
        result.setToken(token);
        result.setLoginSuccess(true);
        return result;
    }
}
