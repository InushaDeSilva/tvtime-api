import * as tv from './index'

//tvtime.login(process.env.TVuser, process.env.TVpass)
tv.login(process.env.TVuser!, process.env.TVpass!, true).then((s:any)=>{

tv.shows().then((data:any) => {
  console.info(JSON.stringify(data,undefined,2))

  tv.show(data[2].id).then((data:any) => {
    console.info(JSON.stringify(data,undefined,2))

    console.log(typeof(data.id))
  
  })
})

//tvtime.logout()
})
