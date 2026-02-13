package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.KeyuyueshijianEntity;
import com.cl.entity.view.KeyuyueshijianView;

import com.cl.service.KeyuyueshijianService;
import com.cl.service.TokenService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.EncryptUtil;
import com.cl.utils.MPUtil;
import com.cl.utils.CommonUtil;
import java.io.IOException;

/**
 * 可预约时间
 * 后端接口
 * @author 
 * @email 
 * @date 2024-04-11 00:48:59
 */
@RestController
@RequestMapping("/keyuyueshijian")
public class KeyuyueshijianController {
    @Autowired
    private KeyuyueshijianService keyuyueshijianService;



    


    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,KeyuyueshijianEntity keyuyueshijian,
		HttpServletRequest request){
        EntityWrapper<KeyuyueshijianEntity> ew = new EntityWrapper<KeyuyueshijianEntity>();

		PageUtils page = keyuyueshijianService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, keyuyueshijian), params), params));

        return R.ok().put("data", page);
    }
    
    /**
     * 前端列表
     */
	@IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,KeyuyueshijianEntity keyuyueshijian, 
		HttpServletRequest request){
        EntityWrapper<KeyuyueshijianEntity> ew = new EntityWrapper<KeyuyueshijianEntity>();

		PageUtils page = keyuyueshijianService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, keyuyueshijian), params), params));
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( KeyuyueshijianEntity keyuyueshijian){
       	EntityWrapper<KeyuyueshijianEntity> ew = new EntityWrapper<KeyuyueshijianEntity>();
      	ew.allEq(MPUtil.allEQMapPre( keyuyueshijian, "keyuyueshijian")); 
        return R.ok().put("data", keyuyueshijianService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(KeyuyueshijianEntity keyuyueshijian){
        EntityWrapper< KeyuyueshijianEntity> ew = new EntityWrapper< KeyuyueshijianEntity>();
 		ew.allEq(MPUtil.allEQMapPre( keyuyueshijian, "keyuyueshijian")); 
		KeyuyueshijianView keyuyueshijianView =  keyuyueshijianService.selectView(ew);
		return R.ok("查询可预约时间成功").put("data", keyuyueshijianView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        KeyuyueshijianEntity keyuyueshijian = keyuyueshijianService.selectById(id);
		keyuyueshijian = keyuyueshijianService.selectView(new EntityWrapper<KeyuyueshijianEntity>().eq("id", id));
        return R.ok().put("data", keyuyueshijian);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        KeyuyueshijianEntity keyuyueshijian = keyuyueshijianService.selectById(id);
		keyuyueshijian = keyuyueshijianService.selectView(new EntityWrapper<KeyuyueshijianEntity>().eq("id", id));
        return R.ok().put("data", keyuyueshijian);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody KeyuyueshijianEntity keyuyueshijian, HttpServletRequest request){
    	keyuyueshijian.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());
    	//ValidatorUtils.validateEntity(keyuyueshijian);
        keyuyueshijianService.insert(keyuyueshijian);
        return R.ok();
    }
    
    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody KeyuyueshijianEntity keyuyueshijian, HttpServletRequest request){
    	keyuyueshijian.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());
    	//ValidatorUtils.validateEntity(keyuyueshijian);
        keyuyueshijianService.insert(keyuyueshijian);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody KeyuyueshijianEntity keyuyueshijian, HttpServletRequest request){
        //ValidatorUtils.validateEntity(keyuyueshijian);
        keyuyueshijianService.updateById(keyuyueshijian);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids){
        keyuyueshijianService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }
    
	








}
