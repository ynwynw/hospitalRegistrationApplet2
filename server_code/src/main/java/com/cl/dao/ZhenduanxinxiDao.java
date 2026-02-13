package com.cl.dao;

import com.cl.entity.ZhenduanxinxiEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.ZhenduanxinxiView;


/**
 * 诊断信息
 * 
 * @author 
 * @email 
 * @date 2024-04-11 00:48:59
 */
public interface ZhenduanxinxiDao extends BaseMapper<ZhenduanxinxiEntity> {
	
	List<ZhenduanxinxiView> selectListView(@Param("ew") Wrapper<ZhenduanxinxiEntity> wrapper);

	List<ZhenduanxinxiView> selectListView(Pagination page,@Param("ew") Wrapper<ZhenduanxinxiEntity> wrapper);
	
	ZhenduanxinxiView selectView(@Param("ew") Wrapper<ZhenduanxinxiEntity> wrapper);
	

}
