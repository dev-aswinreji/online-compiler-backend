import { runJavaScript } from "../services/jsService.js";

export const executeCode = async (req,res) => {
  console.log(req.body,'req.body is empty')
  const { language, code } = req.body;
      console.log(language,'lang', code ,'code') 
  try {
    if(language === 'javascript'){
      const result = runJavaScript(code);
      console.log(result,'result in controller below run code')
      return res.json({output:result})
    }else if (language === 'python'){
      return res.json({output:"Python exectuion is coming soon! stay tuned"})
    }else {
      return res.status(400).json({error:"Unsupported language"})
    }

  } catch (error) {
   return res.status(500).json({error:error.message})
  }
}
