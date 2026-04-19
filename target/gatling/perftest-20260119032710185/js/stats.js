var stats = {
    type: "GROUP",
name: "All Requests",
path: "",
pathFormatted: "group_missing-name-b06d1",
stats: {
    "name": "All Requests",
    "numberOfRequests": {
        "total": "150",
        "ok": "143",
        "ko": "7"
    },
    "minResponseTime": {
        "total": "94",
        "ok": "114",
        "ko": "94"
    },
    "maxResponseTime": {
        "total": "500",
        "ok": "500",
        "ko": "149"
    },
    "meanResponseTime": {
        "total": "143",
        "ok": "145",
        "ko": "110"
    },
    "standardDeviation": {
        "total": "40",
        "ok": "40",
        "ko": "17"
    },
    "percentiles1": {
        "total": "136",
        "ok": "137",
        "ko": "105"
    },
    "percentiles2": {
        "total": "145",
        "ok": "145",
        "ko": "112"
    },
    "percentiles3": {
        "total": "170",
        "ok": "170",
        "ko": "139"
    },
    "percentiles4": {
        "total": "321",
        "ok": "329",
        "ko": "147"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 143,
    "percentage": 95
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 7,
    "percentage": 5
},
    "meanNumberOfRequestsPerSecond": {
        "total": "3.191",
        "ok": "3.043",
        "ko": "0.149"
    }
},
contents: {
"req_post--api-users-7a661": {
        type: "REQUEST",
        name: "POST /api/users/login",
path: "POST /api/users/login",
pathFormatted: "req_post--api-users-7a661",
stats: {
    "name": "POST /api/users/login",
    "numberOfRequests": {
        "total": "1",
        "ok": "1",
        "ko": "0"
    },
    "minResponseTime": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "maxResponseTime": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "meanResponseTime": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "standardDeviation": {
        "total": "0",
        "ok": "0",
        "ko": "-"
    },
    "percentiles1": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "percentiles2": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "percentiles3": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "percentiles4": {
        "total": "262",
        "ok": "262",
        "ko": "-"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 1,
    "percentage": 100
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 0,
    "percentage": 0
},
    "meanNumberOfRequestsPerSecond": {
        "total": "0.021",
        "ok": "0.021",
        "ko": "-"
    }
}
    },"req_create-article-72c71": {
        type: "REQUEST",
        name: "Create Article",
path: "Create Article",
pathFormatted: "req_create-article-72c71",
stats: {
    "name": "Create Article",
    "numberOfRequests": {
        "total": "149",
        "ok": "142",
        "ko": "7"
    },
    "minResponseTime": {
        "total": "94",
        "ok": "114",
        "ko": "94"
    },
    "maxResponseTime": {
        "total": "500",
        "ok": "500",
        "ko": "149"
    },
    "meanResponseTime": {
        "total": "143",
        "ok": "144",
        "ko": "110"
    },
    "standardDeviation": {
        "total": "39",
        "ok": "39",
        "ko": "17"
    },
    "percentiles1": {
        "total": "136",
        "ok": "137",
        "ko": "105"
    },
    "percentiles2": {
        "total": "145",
        "ok": "145",
        "ko": "112"
    },
    "percentiles3": {
        "total": "169",
        "ok": "170",
        "ko": "139"
    },
    "percentiles4": {
        "total": "299",
        "ok": "311",
        "ko": "147"
    },
    "group1": {
    "name": "t < 800 ms",
    "htmlName": "t < 800 ms",
    "count": 142,
    "percentage": 95
},
    "group2": {
    "name": "800 ms <= t < 1200 ms",
    "htmlName": "t >= 800 ms <br> t < 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group3": {
    "name": "t >= 1200 ms",
    "htmlName": "t >= 1200 ms",
    "count": 0,
    "percentage": 0
},
    "group4": {
    "name": "failed",
    "htmlName": "failed",
    "count": 7,
    "percentage": 5
},
    "meanNumberOfRequestsPerSecond": {
        "total": "3.17",
        "ok": "3.021",
        "ko": "0.149"
    }
}
    }
}

}

function fillStats(stat){
    $("#numberOfRequests").append(stat.numberOfRequests.total);
    $("#numberOfRequestsOK").append(stat.numberOfRequests.ok);
    $("#numberOfRequestsKO").append(stat.numberOfRequests.ko);

    $("#minResponseTime").append(stat.minResponseTime.total);
    $("#minResponseTimeOK").append(stat.minResponseTime.ok);
    $("#minResponseTimeKO").append(stat.minResponseTime.ko);

    $("#maxResponseTime").append(stat.maxResponseTime.total);
    $("#maxResponseTimeOK").append(stat.maxResponseTime.ok);
    $("#maxResponseTimeKO").append(stat.maxResponseTime.ko);

    $("#meanResponseTime").append(stat.meanResponseTime.total);
    $("#meanResponseTimeOK").append(stat.meanResponseTime.ok);
    $("#meanResponseTimeKO").append(stat.meanResponseTime.ko);

    $("#standardDeviation").append(stat.standardDeviation.total);
    $("#standardDeviationOK").append(stat.standardDeviation.ok);
    $("#standardDeviationKO").append(stat.standardDeviation.ko);

    $("#percentiles1").append(stat.percentiles1.total);
    $("#percentiles1OK").append(stat.percentiles1.ok);
    $("#percentiles1KO").append(stat.percentiles1.ko);

    $("#percentiles2").append(stat.percentiles2.total);
    $("#percentiles2OK").append(stat.percentiles2.ok);
    $("#percentiles2KO").append(stat.percentiles2.ko);

    $("#percentiles3").append(stat.percentiles3.total);
    $("#percentiles3OK").append(stat.percentiles3.ok);
    $("#percentiles3KO").append(stat.percentiles3.ko);

    $("#percentiles4").append(stat.percentiles4.total);
    $("#percentiles4OK").append(stat.percentiles4.ok);
    $("#percentiles4KO").append(stat.percentiles4.ko);

    $("#meanNumberOfRequestsPerSecond").append(stat.meanNumberOfRequestsPerSecond.total);
    $("#meanNumberOfRequestsPerSecondOK").append(stat.meanNumberOfRequestsPerSecond.ok);
    $("#meanNumberOfRequestsPerSecondKO").append(stat.meanNumberOfRequestsPerSecond.ko);
}
