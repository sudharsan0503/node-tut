const http = require('http')

// const server = http.createServer((req,res)=>{
//   console.log(req)
//   res.write('Welcome to home page')
//   res.end()
// })

const server = http.createServer((req,res)=>{
  if(req.url==='/'){
    res.write('Welcome to home page')
    return res.end()
  }
  else if(req.url==='/about'){
    res.write('Here is our short history')
    return res.end()
  }
  //if no page exists ,then below one will be printed
  res.end(`
    <h1>OOPS!!!</h1>
    <p>We cant seem to find the page u r looking for</p>
    <a href="/">Back home</a>
 `)
})

//what port our server is going to listen
server.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});
//console.log(req) will not print immed as server listens to 5000
//go to server and refresh , then only prints


//below is to show use of package

// const _ = require('lodash')

// const items = [1, [2, [3, [4]]]]
// const newItems = _.flattenDeep(items)
// console.log(newItems)