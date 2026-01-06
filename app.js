const Joi= require('joi')
const express= require('express')
const app = express()
app.use(express.json())

const courses= [
    {id:1, title: "course 1"},
    {id:2, title: "course 2"},
    {id:3, title: "course 3"},
    {id:4, title: "course 4"},
]

app.get('/', (req, res)=>{
    res.send('Hello World')
})

app.get('/api/courses', (req, res)=>{
    res.send(courses)
})

// getting a single course
app.get('/api/courses/:id', (req, res)=>{
  const course = courses.find(c => c.id === parseInt(req.params.id))
  if(!course){
    res.status(404).send('course with given ID not found')
  }
  else( res.send(course))
})

// creat a course
app.post('/api/courses', (req, res)=>{

    const schema = Joi.object({
        title: Joi.string().min(3).required()
    })
    const {error}= schema.validate(req.body)
    if(error){
         return res.status(400).send(error.details[0].message)
    }

    // if(!req.body.name||req.body.name>3){
    //     res.status(400).send('name is required')
    //     return
   // }
    const course={
        id: courses.length +1,
        title: req.body.title
    }
    courses.push(course)
    res.send(course)
});

// update a course
app.put('/api/courses/:id', (req, res)=>{
    //  check if course exist
    const course = courses.find(c=> c.id===parseInt(req.params.id))
    if(!course){ 
        return res.status(404).send("Courses does not exist"
)}
//  Validate input
const schema= Joi.object({
    title: Joi.string().min(3).required()
})
const updated= schema.validate(req.body)
if(error){
    res.status(400).send(error.details[0].message)
 return }

 course.title= req.body.title
 res.send(course)
})

app.delete('/api/courses/:id', (req, res)=> {
   const course = courses.find(c=> c.id === parseInt(req.params.id))
    if(!course){
         res.status(404).send("Courses does not exist")
    }
        const index = courses.indexOf(course)
        courses.splice(index, 1)

        res.send(course)
    
    })

// PORT
const port = process.env.PORT || 3000
app.listen(port, ()=> console.log(`App listening on port ${port}...`)) 