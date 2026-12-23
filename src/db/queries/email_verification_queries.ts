import {db} from '../db.js';

const storeVerificationCode = async (userId: string, hashedCode: string) => {

  const sql = `
   INSERT INTO email_verifications (user_id, code_hash, expires_in)
   VALUES ($1, $2, $3)
    `
     try{
  const result = await db.query(sql, [userId, hashedCode, new Date(Date.now() + 10 * 60 * 1000)]);

  return {status:'success'};
  } catch(err){
    if(err instanceof Error){
       console.log(err.message);
        return {error:{
      message: err.message
    }} 
      
    }
    console.log('An error occured on the database');
    return {error:{
      message: 'An error occured on the database'
    }} 
   
  }
}

const getVerificationRecord = async (userId: string,) => {

  const sql = `
   SELECT * 
   FROM email_verifications
   WHERE user_id = $1
    `
     try{
  const result = await db.query(sql, [userId]);

  return {record: result.rows[0]};
  } catch(err){
    if(err instanceof Error){
       console.log(err.message);
        return {error:{
      message: err.message
    }} 
      
    }
    console.log('An error occured on the database');
    return {error:{
      message: 'An error occured on the database'
    }} 
   
  }
}

const updateVerificationRecord = async (userId: string, hashedCode: string  ) => {

  const sql = `
  UPDATE email_verifications
  SET code_hash = $1, attempts = attempts + 1, expires_in = $2, updated_at = NOW()
  WHERE user_id = $3
    `
     try{
  const result = await db.query(sql, [hashedCode, new Date(Date.now() + 10 * 60 * 1000), userId]);

  return {record: result.rows[0]};
  } catch(err){
    if(err instanceof Error){
       console.error(err.message);
        return {error:{
      message: err.message
    }} 
      
    }
    console.log('An error occured on the database');
    return {error:{
      message: 'An error occured on the database'
    }} 
   
  }
}

const updateUserEmailVerificationStatus = async (userId: string) => {

  const sql = `
  UPDATE users
  SET is_verified = true, updated_at = $1
  WHERE id = $2
    `
    
try{
  const result = await db.query(sql, [new Date(), userId]);

  return {record: result.rows[0]};
  } catch(err){
    if(err instanceof Error){
       console.error(err.message);
        return {error:{
      message: err.message
    }} 
      
    }
    console.log('An error occured on the database');
    return {error:{
      message: 'An error occured on the database'
    }} 
   
  }
}

export {storeVerificationCode, getVerificationRecord, updateVerificationRecord, updateUserEmailVerificationStatus }