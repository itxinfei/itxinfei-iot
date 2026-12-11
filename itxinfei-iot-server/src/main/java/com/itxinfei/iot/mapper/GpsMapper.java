package com.itxinfei.iot.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.itxinfei.iot.config.MybatisRedisCache;
import com.itxinfei.iot.entity.GPSEntity;
import org.apache.ibatis.annotations.CacheNamespace;
import org.apache.ibatis.annotations.Mapper;

@Mapper
@CacheNamespace(implementation= MybatisRedisCache.class,eviction=MybatisRedisCache.class)
public interface GpsMapper extends BaseMapper<GPSEntity>{
}
