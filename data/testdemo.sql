/*
MySQL Data Transfer
Source Host: localhost
Source Database: testdemo
Target Host: localhost
Target Database: testdemo
Date: 2025/3/15 18:07:16
*/

SET FOREIGN_KEY_CHECKS=0;
-- ----------------------------
-- Table structure for chart_data
-- ----------------------------
CREATE TABLE `chart_data` (
  `category` varchar(20) DEFAULT NULL,
  `value` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- ----------------------------
-- Records 
-- ----------------------------
INSERT INTO `chart_data` VALUES ('衬衫', '5');
INSERT INTO `chart_data` VALUES ('羊毛衫', '20');
INSERT INTO `chart_data` VALUES ('雪纺衫', '36');
INSERT INTO `chart_data` VALUES ('裤子', '10');
INSERT INTO `chart_data` VALUES ('高跟鞋', '10');
INSERT INTO `chart_data` VALUES ('袜子', '20');
