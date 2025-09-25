import {ReportCard} from "@/components/ui/ReportCard";

const HomePage = () => {
    return(
        <div className="w-full h-full overflow-y-auto [&::-webkit-scrollbar]:w-2
                          [&::-webkit-scrollbar-track]:rounded-full
                          [&::-webkit-scrollbar-track]:bg-gray-100
                          [&::-webkit-scrollbar-thumb]:rounded-full
                          [&::-webkit-scrollbar-thumb]:bg-gray-300
                          dark:[&::-webkit-scrollbar-track]:bg-[#EBEBEB]
                          dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500 p-8">
            <div className="pb-8">
                home
            </div>
            <div className="flex justify-between flex-wrap gap-y3">
                <ReportCard/>
                <ReportCard/>
                <ReportCard/>
                <ReportCard/>
            </div>
        </div>
    )
}

export default HomePage;
