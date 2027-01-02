const pageNames: Record<string, string>[] = [
    {pageUrl: "/phigros", pageName: "Phigros", description: "Ranking score", platform: "mobile"},
    {pageUrl: "/maimai-dx", pageName: "maimai DX", description: "DX Rating", platform: "arcade"},
]

function getPageName(pageUrl: string): string {
    for (let i = 0; i < pageNames.length; i++){
        if (pageNames[i].pageUrl === pageUrl){
            return pageNames[i].pageName
        }
    }
    if (pageUrl === "/") {
        return "Home";
    }
    if (pageUrl === "/about") {
        return "About";
    }
    return "";
}

function getPageList(platform: string = ""): Record<string, string>[] {
    if (platform === "") {
        return pageNames;
    }
    let pageList: Record<string, string>[] = [];
    for (let i=0; i<pageNames.length; i++){
        if (pageNames[i].platform === platform) {
            pageList.push(pageNames[i]);
        }
    }
    return pageList;
}

function getPageCount(platform: string = ""): number {
    let pageList: Record<string, string>[] = getPageList(platform);
    return pageList.length;
}

export {getPageName, getPageList, getPageCount};