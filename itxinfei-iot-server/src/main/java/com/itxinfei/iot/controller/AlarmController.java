package com.itxinfei.iot.controller;


import com.itxinfei.iot.dto.QuotaAllInfo;
import com.itxinfei.iot.exception.BussinessException;
import com.itxinfei.iot.vo.AlarmVO;
import com.itxinfei.iot.vo.Pager;

import com.itxinfei.iot.entity.AlarmEntity;
import com.itxinfei.iot.service.AlarmService;
import com.itxinfei.iot.service.QuotaService;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.web.bind.annotation.*;

/**
 *
 */
@RestController
@RequestMapping("/alarm")
public class AlarmController {

    @Autowired
    private AlarmService alarmService;

    /**
     *
     */
    @PostMapping
    public boolean create(@RequestBody AlarmVO vo) {
        try {
            AlarmEntity entity = new AlarmEntity();
            BeanUtils.copyProperties(vo, entity);

            return alarmService.save(entity);
        } catch (DuplicateKeyException e) {
            throw new BussinessException("已存在该名称");
        }
    }

    /**
     *
     */
    @GetMapping
    public Pager<AlarmEntity> queryPage(@RequestParam(value = "page", required = false, defaultValue = "1") Long page,
                                        @RequestParam(value = "pageSize", required = false, defaultValue = "10") Long pageSize,
                                        @RequestParam(value = "name", required = false) String name,
                                        @RequestParam(value = "quotaId", required = false) Integer quotaId) {
        return new Pager<>(alarmService.queryPage(page, pageSize, name, quotaId));
    }

    /**
     *
     */
    @DeleteMapping("/{id}")
    public Boolean delete(@PathVariable Integer id) {
        return alarmService.removeById(id);
    }

    /**
     *
     */
    @PutMapping
    public Boolean update(@RequestBody AlarmVO vo) {
        try {
            if (vo.getId() == null) {
                return false;
            }
            AlarmEntity entity = new AlarmEntity();
            BeanUtils.copyProperties(vo, entity);
            return alarmService.updateById(entity);
        } catch (DuplicateKeyException e) {
            throw new BussinessException("已存在该名称");
        }
    }

    /**
     * 告警日志查询
     *
     * @param page
     * @param pageSize
     * @param start
     * @param end
     * @param alarmName
     * @param deviceId
     * @return
     */
    @GetMapping("/log")
    public Pager<QuotaAllInfo> alarmLog(@RequestParam(value = "page", required = false, defaultValue = "1") Long page,
                                        @RequestParam(value = "pageSize", required = false, defaultValue = "10") Long pageSize,
                                        @RequestParam(value = "start") String start,
                                        @RequestParam(value = "end") String end,
                                        @RequestParam(value = "alarmName", required = false, defaultValue = "") String alarmName,
                                        @RequestParam(value = "deviceId", required = false, defaultValue = "") String deviceId) {

        return alarmService.queryAlarmLog(page, pageSize, start, end, alarmName, deviceId);
    }
}
