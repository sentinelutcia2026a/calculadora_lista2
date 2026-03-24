
const express = require('express');
const app = express();

const morgan = require('morgan'); 

const cors = require('cors');

app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2);

app.use(morgan('dev'));


app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use(cors());

app.get('/', (req,res)=>{
	res.json(
	{
		"Title":"Hola mundo esta es mi primera api"
	})
});


app.post('/suma', (req,res)=> {
	const { n1,n2 } = req.body;

	if(!n1 || !n2){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = n1 + n2;

	res.send({ r });
})

app.post('/acu', (req,res)=> {
	const { l} = req.body;

	if(!l){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = l* l;

	res.send({ r });
})

app.post('/at', (req,res)=> {
	const { b,al } = req.body;

	if(!b || !al){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r= (b * al) / 2;

	res.send({ r });
})

app.post('/acir', (req,res)=> {
	const { ra } = req.body;

	if(!ra){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = 3.1416 * (ra * ra);

	res.send({ r });
})

app.post('/per-cir', (req,res)=> {
	const { di } = req.body;

	if(!di){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = 3.1416 * di;

	res.send({ r });
})

app.post('/per-cu', (req,res)=> {
	const { l} = req.body;

	if(!l){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = 4 * l;

	res.send({ r });
})

app.post('/per-tri', (req,res)=> {
	const { l} = req.body;

	if(!l){
		return res.status(400).send({ error: 'Inserta un numero' });
	}

	const r = l * 3;

	res.send({ r });
})


app.listen(app.get('port'), ()=>{
	console.log("Iniciamos el servidor en el puerto 3000");
});

