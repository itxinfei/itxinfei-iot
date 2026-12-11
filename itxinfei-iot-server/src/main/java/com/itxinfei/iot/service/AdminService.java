package com.itxinfei.iot.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.itxinfei.iot.entity.AdminEntity;

public interface AdminService extends IService<AdminEntity>{
    /**
     * 登录
     * @param loginName
     * @param password
     * @return
     */
    Integer login(String loginName,String password);
}
