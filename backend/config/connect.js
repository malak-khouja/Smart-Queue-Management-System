const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/filedattenteBD')
    .then(()=>{
        console.log('bd connected');
    }).catch(
        (err)=>{
            console.log(err);
            
    })

module.exports = mongoose;