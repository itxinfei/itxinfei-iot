package com.itxinfei.iot.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.itxinfei.iot.dto.DeviceFullInfo;
import com.itxinfei.iot.dto.DeviceLocation;
import com.itxinfei.iot.entity.GPSEntity;

import java.util.List;
import java.util.Map;

public interface GpsService extends IService<GPSEntity>{

    /**
     * 修改gps指标
     * @param gpsEntity
     * @return
     */
    boolean update(GPSEntity gpsEntity);

    GPSEntity getGps();


    /**
     * 分析gps
     * @param topic
     * @param payloadMap
     * @return
     */
    DeviceLocation analysis(String topic,Map<String,Object> payloadMap);


    /**
     * 根据经纬度获取一定范围内的设备信息
     * @param lat
     * @param lon
     * @param distance
     * @return
     */
    List<DeviceFullInfo> getDeviceFullInfo( Double lat,Double lon, Integer distance );

}
