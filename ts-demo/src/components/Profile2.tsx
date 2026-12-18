import {type Person} from '../types/Person'

function Profile2(){
    const person2:Person={
        name:"Riya Jain",
        age:28,
        hobbies:["reading","cooking","music","coding"]
    };
    let memberCode=null;
    if(person2.membershipTier)
        memberCode = <p>"Membership type is ${person2.membershipTier}"</p>
    return(
        <section className='bg-blue-50 w-1/2'>
            <h1>{person2.name}</h1>
            <h3>{person2.age}</h3>
            {person2.hobbies.map((hobby,index)=> {
                return <p key={index}>{hobby}</p>
            })}
            {memberCode}
        </section>
    );
}

export default Profile2;