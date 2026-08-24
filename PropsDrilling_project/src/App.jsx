import React from 'react'
import { Bookmark } from 'lucide-react'
import Cards from './Cards'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://th.bing.com/th/id/OIP.uBYsSL7JDekYP3VpxWZvYQHaHa?w=180&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    location: {
      city: "Mountain View",
      country: "USA"
    }
  },
  {
    brandLogo: "data:image/webp;base64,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",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: {
      city: "Seattle",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.lQ9JvL9Rxhx_s-VKQNEidgHaEK?w=316&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: {
      city: "Menlo Park",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.YexzpbZifHqZnfOOFBOHkgHaEK?w=313&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Apple",
    datePosted: "7 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: {
      city: "Cupertino",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Netflix",
    datePosted: "12 days ago",
    post: "Platform Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: {
      city: "Los Gatos",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.8GuFNcWdmp5AsdHZcfLTCgHaE8?w=306&h=204&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: {
      city: "Redmond",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.Gh8k1gS5C-mc1W9h1Z3LSQHaEK?w=326&h=183&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Tesla",
    datePosted: "9 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$68/hr",
    location: {
      city: "Austin",
      country: "USA"
    }
  },
  {
    brandLogo: "data:image/webp;base64,UklGRnQFAABXRUJQVlA4IGgFAADwJQCdASq5AMYAPp1EnkmlpCMhMDMIULATiWJu3pfphLY/7h+R3h4iW8H+U3SJ9BeD8o75tv132yfPT+teonzAP1h6S/mA/Wn9QPeO9Ev0AfIB+nfW5+gB5X/7r/DP+2Xphaqv4+s084uMws5DAlSL6Pzs2dv+dIi1lonWsWjbh2b0IqNqJM5kshW0Lh+zFVYmbA2Gw2Gv4U1evNM6YttiBE8f0K4+jM80LoZwA4+jIQwxpVLx84MPjEqY73Hg+HPVX6z4hxkzQYmNw/w4KUMLJ/UQs4hof+U6FmCGMZqYA4f4cFKF9y8D8WLH4hWcMoFnUssYnypiUO+yASXsdDXnzvaqgzJ3F9TDHt1+xpPrnTRKg4CsGXuRq3m83m8vabZJIONsYY+1i0bcOi/f5l8mLzgVhKLqlTAA/veCcXpUl5v0eotpMgrXfyVsxF+HrdngjCBfsUNmBBF/N5+6+MXp7QHrBVkQLuPCCq0YHnXttXV1vECmxdrPfp2Md4b1alq+kcTcMTC1cAAEpFchQ5i1gBxEdgBvgTaaLbgqirBTUXkdGHr8m/fimJpsN63kX7i0yValyxpp41svsmfSdCRSGOYFXrKpVKdzhV3+LjM9/pYFsfuA9tnhI88w6tsWU/0E9wsTbATNKXcTBcd9wVv5YxzISeKlKjD/m1Ojw/3JF+Kz54fyZZOWHqfwJMt/fmhVEZZQEjtDCQAhDTR0W7xG1s5u1sMhJ34ywD5yJMpXpOrcl5ZFpedo8apsZe9kcQUHDfJpWEuxAfe79QjXTyV+MjXivnfxrKsqJCAsiYt51t0J3KvDUnjmMy5goNn+hVNUjMfNJs5V6gvYd0q9X9Q+DDyBH5eDQN4rihPjbMrD8dti9W6xrhActzLD9v66JOyrq49TsCMrX3JcgrIqjKx0vAH1Zkgw3VHYMqs/h0IoBxeAhS/5w2qZxEy8VGLv+MlkeGBinTUtxfy0K7r7mWLdhX+4v9P2AfLJczwfWDhuXV5vyOiue5eWYuJBB12PXh/Ljhg12DUW2aVMT2+Nur7bY7cMtuTrta1XLG9SPXAuHn3OIXzj8vj6euNRzybuRxWEIn5JPWv47Kp7UlmSu7a8Mp+fXFH/2raeR8/0TvitLsFszc7M3uYr6khfqZMKtmstNN+4H0fyM+O07XcdzrxuvEpwKJFYR7cmrYHkyGhf2jcr80anDTSq39L2Y9xtT9Dp/7JLG9IXeId22WHnaRtQjZe+6Hvf1K+GbUxeN+Zg8FSQuiwiavpaReYoFUJtm/+MK5Vs2Ua8/BZWVJS67oHKJRA+z2gsVOvLHS69DFF0Z8lPpdNGNwvVR88+r8kyNh6CpzTRThJU0a6SpoCmHOjn+4GWBPJU4rT6w4qNy1LZTKe6FzwRltAW0Es76vPfD+pLrUwpECKA8M3je0WHEGG7EPXqo397cUerFbv2f6Jmb/1njKb9SmYKZVzExYuSyX4btdf+56wY2+BpUSMHBSrfv9AkT6QYhjeBYUHOCb1niF1UAKY0feMbGE3lvnjiWCuV5DCRl7e6FtDdBcJ1cgmsyS6gghmWoykXIGQnnql+sOikiwcXMeB2x/iRNe3jAxQ1KUg/XC5XepXWdwQMv7K7d+KK4AUDCzc6mHjFtdl7XuR1ELlDJG88ckE5kWyNrGe9U8Ysx0kZpCaga4z32cQA3QYghJBHDL6m8Yc6fobasobY8076Nh98hziGp32SDkgZosUYM6su/z0SkMIfx75zGT6qqOMRATfjYIQAQ3iupPbDf1jgmCUCpmD8zGCB5r1JyGv6GaLWx6BaFaUq92blFZX6DJXvaMDxm6uc+nGQ04Aqx0morPAA",
    companyName: "Adobe",
    datePosted: "14 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: {
      city: "San Jose",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.lbiwxV8_YrjosuoPefLn7QHaFj?w=220&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Uber",
    datePosted: "4 days ago",
    post: "Data Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$67/hr",
    location: {
      city: "San Francisco",
      country: "USA"
    }
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.GXwIOnsdHbwLx8NASxPusQHaEK?w=297&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    companyName: "Airbnb",
    datePosted: "15 days ago",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: {
      city: "San Francisco",
      country: "USA"
    }
  }
];

  return (
      <div className='parent'>
        {jobOpenings.map((elements, idx) => {
          return <div key={idx}>
            <Cards company={elements.companyName} logo = {elements.brandLogo} date = {elements.datePosted} post = {elements.post} tag1 = {elements.tag1} tag2 = {elements.tag2} pay = {elements.pay} location = {elements.location} />
          </div> ;
        })}
      </div>
  )
}

export default App