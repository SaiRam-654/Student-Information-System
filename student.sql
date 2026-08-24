-- Original schema only. Seed data sanitized for the public demo.
-- The live site does not run this file. See js/app.js for demo records.

CREATE DATABASE IF NOT EXISTS student;
USE student;

CREATE TABLE IF NOT EXISTS contact (
  name int(10) unsigned NOT NULL auto_increment,
  email varchar(45) NOT NULL,
  message varchar(45) NOT NULL,
  PRIMARY KEY (name)
);

CREATE TABLE IF NOT EXISTS dept (
  deptno int(10) unsigned NOT NULL,
  cname varchar(45) NOT NULL,
  strength varchar(45) NOT NULL,
  PRIMARY KEY (deptno)
);

INSERT INTO dept (deptno, cname, strength) VALUES
 (101,'CSE','501-590'),
 (102,'IT','591-680'),
 (103,'MECH','591-680'),
 (104,'ECE','591-680');

CREATE TABLE IF NOT EXISTS staff (
  IDTNO int(10) unsigned NOT NULL,
  USERNAME varchar(45) NOT NULL,
  PASSWORD varchar(45) NOT NULL,
  NAME varchar(45) NOT NULL,
  FATHERNAME varchar(45) NOT NULL,
  DATEOFBIRTH varchar(45) NOT NULL,
  EMAIL varchar(45) NOT NULL,
  TELEPHONE varchar(45) NOT NULL,
  ADDRESS varchar(45) NOT NULL,
  SALARY int(10) unsigned NOT NULL,
  CLGCODE varchar(45) NOT NULL,
  PRIMARY KEY (IDTNO, USERNAME)
);

INSERT INTO staff VALUES
 (1001,'faculty','demo123','Dr. Meera Iyer','R Iyer','17/10/1978','meera@demo.edu','9000000010','Thanjavur',60000,'IT');

CREATE TABLE IF NOT EXISTS stud (
  ROLLNO int(11) default NULL,
  USERNAME varchar(45) NOT NULL,
  PASSWORD varchar(45) NOT NULL,
  NAME varchar(45) NOT NULL,
  FATHERNAME varchar(45) NOT NULL,
  DATEOFBIRTH varchar(45) NOT NULL,
  EMAIL varchar(45) NOT NULL,
  TELEPHONE varchar(45) NOT NULL,
  ADDRESS varchar(45) NOT NULL,
  VALIDITY int(11) default NULL,
  CLGCODE varchar(45) NOT NULL,
  PRIMARY KEY (USERNAME)
);

INSERT INTO stud VALUES
 (120015001,'student','demo123','Asha Rao','K Rao','14/05/1998','asha@demo.edu','9000000001','Chennai',82,'IT'),
 (120015002,'rahul','demo123','Rahul Menon','S Menon','02/11/1997','rahul@demo.edu','9000000002','Coimbatore',74,'CSE');
