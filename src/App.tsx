
// function MyButton() {
//   return <button>I'm a button</button>;
// }
// function MySecondButton() {
//   return <button>Second Button</button>;
// }

// function AboutPage() {
//   return (
//     <>
//       <h1>About</h1>
//       <p>
//         Hello there.
//         <br />
//         How do you do?
//       </p>
//     </>
//   );
// }

// export default function MyApp() {
//   return (
//     <>
//       <div>
//         <h1>Welcome to my app</h1>
//         <img className="avatar" />
//         <MyButton />
//       </div>
//       <div>
//         <h1>Another Welcome</h1>
//         <MySecondButton />
//       </div>
//       <div>
//         <AboutPage />
//       </div>
//     </>
//   );
// }

const user = {
name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
}

export default function Profile() {
  return (
    <>
    <h1>{user.name}</h1>
    <img
      className="avatar"
      src={user.imageUrl}
      alt={'Photo of ' + user.name}
      style={{
        width: user.imageSize,
        height: user.imageSize
      }}
      />
    
    </>
  )
}