// import Expo from "./components/Test"
import Props from "./components/Props"
import Expo from "./components/Test"


function App() {


  const jobOpenings = [
    {
      brandLogo: "/logos/google.png",
      companyName: "Google",
      datePosted: "3 days ago",
      position: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$42/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/meta.png",
      companyName: "Meta",
      datePosted: "1 week ago",
      position: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      salary: "$58/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/amazon.png",
      companyName: "Amazon",
      datePosted: "5 days ago",
      position: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$47/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/apple.png",
      companyName: "Apple",
      datePosted: "2 weeks ago",
      position: "iOS Developer",
      tag1: "Part Time",
      tag2: "Senior Level",
      salary: "$65/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/netflix.png",
      companyName: "Netflix",
      datePosted: "4 days ago",
      position: "Full Stack Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      salary: "$70/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/microsoft.png",
      companyName: "Microsoft",
      datePosted: "6 days ago",
      position: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$55/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/nvidia.png",
      companyName: "NVIDIA",
      datePosted: "2 days ago",
      position: "AI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$85/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/uber.png",
      companyName: "Uber",
      datePosted: "3 weeks ago",
      position: "Data Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      salary: "$52/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/adobe.png",
      companyName: "Adobe",
      datePosted: "1 day ago",
      position: "UI Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      salary: "$49/hr",
      location: "Mumbai, India"
    },
    {
      brandLogo: "/logos/openai.png",
      companyName: "OpenAI",
      datePosted: "2 weeks ago",
      position: "Software Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      salary: "$95/hr",
      location: "Mumbai, India"
    }
  ];


  console.log(jobOpenings);

  return (
    <div className="parent">

      {
        jobOpenings.map((elem, idx) => {

          return (
            <Props
              key={idx}
              logo={elem.brandLogo}
              companyname={elem.companyName}
              date={elem.datePosted}
              position={elem.position}
              tag1={elem.tag1}
              tag2={elem.tag2}
              salary={elem.salary}
              location={elem.location}
            />
          )
        })
      }

    </div>
  )
}
export default App