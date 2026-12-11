package com.itxinfei.iot.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.itxinfei.iot.entity.BoardEntity;

public interface BoardService extends IService<BoardEntity>{

    /**
     * 删除看板
     * @param boardId
     * @return
     */
    Boolean disable(Integer boardId);
}
