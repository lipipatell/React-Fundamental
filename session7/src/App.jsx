import TrendingSongs from "./TrendingSong";
import IPLScoreFetcher from "./IPLScoreFetcher";
import MovieSuggestions from "./MovieSuggestions";
import DataFetch from "./DataFetch";


function App(){

 return(
  <div>

    <TrendingSongs />

    <hr/>

    <IPLScoreFetcher />

    <hr/>

    <MovieSuggestions />

    <hr/>

    <DataFetch />

  </div>
 )

}


export default App;