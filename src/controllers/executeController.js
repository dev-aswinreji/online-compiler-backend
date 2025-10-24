import { runJavascript } from "../services/jsService.js";

export const executeCode = async (req,res) => {
  const { language, code } = req.body;
  try {
    
    if(language === 'javascript'){
      const result = runJavascript(code);
      console.log(result,'result is here')
      return res.json({output:result})
    }else if (language === 'python'){
      return res.json({output:"Python exectuion is coming soon! stay tuned"})
    }else {
      return res.status(400).json({error:"Unsupported language"})
    }

  } catch (error) {
   return res.error(500).json({error:error.message})
  }
}
