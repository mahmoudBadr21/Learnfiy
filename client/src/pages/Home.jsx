import { useNavigate } from 'react-router-dom'
import Hero from '../components/home/hero/Hero'
import SearchBar from '../components/home/searchBar/SearchBar'
import CateSec from '../components/home/cateSection/CateSec'
import Featured from '../components/home/featured/Featured'
import TopRate from '../components/home/topRate/TopRate'
import ChooseUs from '../components/home/chooseUs/ChooseUs'
import Stats from '../components/home/stats/Stats'
import useFetch from '../hooks/useFetch'
import FullPageSpinner from '../utility/FullPageSpinner'

const Home = () => {
  const navigate = useNavigate()
  const { data, loading, error } = useFetch("/courses")

  if (loading) return <FullPageSpinner />
  if (error) return <p className='load-error'>Error in load</p>
  return (
    <section className="home">
      <Hero />
      <SearchBar />
      <CateSec data={data} />
      <Featured data={data} />
      <TopRate data={data} />
      <ChooseUs />
      <Stats />
      <button
        className="btn marBottom"
        style={{
          width: "fit-content",
          position: "relative",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onClick={() => navigate("/courses")}
      >
        Browse Courses
      </button>
    </section>
  );
}

export default Home