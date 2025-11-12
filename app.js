const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs')
app.use(express.static('static'));
app.use(express.urlencoded())

app.get('/', (req, res) => {
    res.render('home', { text: text })
})

let text = []




app.post('/add', (req, res) => {
    text.push({
        note: req.body.input, id: Date.now()
    });
    return res.redirect('/');
});

app.get('/delete/:id', (req, res) => {
    let deleteId = req.params.id
    text = text.filter((element) => {
        return element.id != deleteId
    })
    return res.redirect('/')
})

app.get('/view/:id', (req, res) => {
    const noteId = req.params.id;
    const foundNote = text.find(item => item.id == noteId);
    if (!foundNote) return res.redirect('/');
    res.render('view', { note: foundNote });
});



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
