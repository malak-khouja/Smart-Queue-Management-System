const mongoose = require('mongoose');
const  Personnel = mongoose.model('Personnel', {
    nom:{
        type : String
    },
    prénom:{
        type : String
    },
    numéro:{
        type : Number
    },
    email:{
        type : String
    },
    password:{
        type : String
    },
    secteur:{
        type : String
    },
    type:{
        type : String
    },
})
module.exports = Personnel;
