import {parseAsString, useQueryState} from "nuqs";

// const[x, setx] = useState();
// const[urlX, setUrlX] = useQueryState();



export function useSearchParam(){
    return useQueryState(
        "search",
        parseAsString.withDefault("").withOptions({
            clearOnDefault: true
        }),
    );
};
