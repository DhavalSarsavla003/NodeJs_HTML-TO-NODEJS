const data =[];

const defaultRoute = (req, res) => {
    res.render('index');
}
const shop=(req,res)=>{
   res.render('./pages/shop');
}
const about=(req,res)=>{
   res.render('./pages/about');
}
const about_detail=(req,res)=>{
   res.render('./pages/about-detail');
}
const blog=(req,res)=>{
   res.render('./pages/blog');
}
const blog_detail=(req,res)=>{
   res.render('./pages/blog-detail');
}
const cart=(req,res)=>{
   res.render('./pages/cart');
}
const contact=(req,res)=>{
   res.render('./pages/contact');
}
const element=(req,res)=>{
   res.render('./pages/element');
}
const login=(req,res)=>{
   res.render('./pages/login');
}

const viewData= (req,res)=>{
   data.push(req.body);
   console.log(data);
   res.redirect('/contact');
}

module.exports={
    defaultRoute,
    shop,
    about,
    about_detail,
    blog,
    blog_detail,
    cart,
    contact,
    element,
    login,
    viewData
}