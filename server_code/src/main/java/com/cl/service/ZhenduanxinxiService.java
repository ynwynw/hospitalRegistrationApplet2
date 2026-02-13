package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.ZhenduanxinxiEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ZhenduanxinxiView;


/**
 * 诊断信息
 *
 * @author 
 * @email 
 * @date 2024-04-11 00:48:59
 */
public interface ZhenduanxinxiService extends IService<ZhenduanxinxiEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<ZhenduanxinxiView> selectListView(Wrapper<ZhenduanxinxiEntity> wrapper);
   	
   	ZhenduanxinxiView selectView(@Param("ew") Wrapper<ZhenduanxinxiEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<ZhenduanxinxiEntity> wrapper);
   	

}

