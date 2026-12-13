import Avatar from "../src/avatar/Avatar.uf.tsx";
import AvatarFallback from "../src/avatar/AvatarFallback.uf.tsx";
import AvatarGroup from "../src/avatar/AvatarGroup.uf.tsx";
import Kbd from "../src/kbd/Kbd.uf.tsx";
import Progress from "../src/progress/Progress.uf.tsx";
import Rating from "../src/rating/Rating.uf.tsx";
import Skeleton from "../src/skeleton/Skeleton.uf.tsx";
import Spinner from "../src/spinner/Spinner.uf.tsx";
import Stepper from "../src/stepper/Stepper.uf.tsx";
import StepperItem from "../src/stepper/StepperItem.uf.tsx";
import StepperSeparator from "../src/stepper/StepperSeparator.uf.tsx";
import StepperTitle from "../src/stepper/StepperTitle.uf.tsx";
import StepperTrigger from "../src/stepper/StepperTrigger.uf.tsx";

/**
 * Progress, spinner, skeleton, rating, avatars, kbd and stepper.
 * @category Misc
 */
export default function FeedbackAndMisc() {
	return (
		<div class="grid w-[28rem] gap-6">
			<Progress value={60} />
			<div class="flex items-center gap-4">
				<Spinner />
				<Rating value={3.5} />
				<Kbd>⌘K</Kbd>
			</div>
			<Skeleton class="h-6 w-48" />
			<AvatarGroup max={3}>
				<Avatar>
					<AvatarFallback>AB</AvatarFallback>
				</Avatar>
				<Avatar>
					<AvatarFallback>CD</AvatarFallback>
				</Avatar>
				<Avatar>
					<AvatarFallback>EF</AvatarFallback>
				</Avatar>
				<Avatar>
					<AvatarFallback>GH</AvatarFallback>
				</Avatar>
			</AvatarGroup>
			<Stepper>
				<StepperItem step={0}>
					<StepperTrigger>1</StepperTrigger>
					<StepperTitle>Account</StepperTitle>
				</StepperItem>
				<StepperSeparator step={0} />
				<StepperItem step={1}>
					<StepperTrigger>2</StepperTrigger>
					<StepperTitle>Payment</StepperTitle>
				</StepperItem>
			</Stepper>
		</div>
	);
}
