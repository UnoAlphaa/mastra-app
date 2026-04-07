export interface Repo {
    name: string;
    owner : {
        login : string;
    };
    description : string | null;
    stargazers_count : number;
    open_issues : number;
    language : string;
}