package com.cl.dao;

import com.cl.entity.KeyuyueshijianEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.KeyuyueshijianView;


/**
 * 可预约时间
 * 
 * @author 
 * @email 
 * @date 2024-04-11 00:48:59
 */
public interface KeyuyueshijianDao extends BaseMapper<KeyuyueshijianEntity> {
	
	List<KeyuyueshijianView> selectListView(@Param("ew") Wrapper<KeyuyueshijianEntity> wrapper);

	List<KeyuyueshijianView> selectListView(Pagination page,@Param("ew") Wrapper<KeyuyueshijianEntity> wrapper);
	
	KeyuyueshijianView selectView(@Param("ew") Wrapper<KeyuyueshijianEntity> wrapper);
	

}
